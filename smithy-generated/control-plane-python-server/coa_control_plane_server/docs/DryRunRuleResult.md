# DryRunRuleResult

Terminal outcome for ONE Rule in a dry-run job. `status` is the explicit four-state result the UI renders (never a bare pass/fail):   conforms       — no violations in the sampled data (sampleSize rows/instances)   violations     — violationCount offenders found (examples carries up to K)   not_evaluable  — nothing to validate against (empty KG / no mapping / 0 rows)   error          — the dry-run itself could not run (soft; Rule unchanged)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule_id** | **str** | Rule this result belongs to. | 
**status** | **str** | One of: conforms | violations | not_evaluable | error. | 
**violation_count** | **float** | Number of violations found in the sample (present when status&#x3D;violations). | [optional] 
**sample_size** | **float** | Size of the data sample validated against (rows/instances). Always shown with a conforms/violations result so the UI never implies full-population proof (\&quot;no violations in a sample of N\&quot;). | [optional] 
**examples** | [**List[DryRunViolationExample]**](DryRunViolationExample.md) | Up to K example offenders (present when status&#x3D;violations). | [optional] 
**reason** | **str** | Why a result is not_evaluable or error (e.g. \&quot;no data for this type\&quot;, \&quot;no published mapping\&quot;, soft validator error). Human-readable. | [optional] 

## Example

```python
from coa_control_plane_server.models.dry_run_rule_result import DryRunRuleResult

# TODO update the JSON string below
json = "{}"
# create an instance of DryRunRuleResult from a JSON string
dry_run_rule_result_instance = DryRunRuleResult.from_json(json)
# print the JSON string representation of the object
print(DryRunRuleResult.to_json())

# convert the object into a dict
dry_run_rule_result_dict = dry_run_rule_result_instance.to_dict()
# create an instance of DryRunRuleResult from a dict
dry_run_rule_result_from_dict = DryRunRuleResult.from_dict(dry_run_rule_result_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


