# GetDryRunRulesJobResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**job_id** | **str** | Handle of the dry-run job. | 
**status** | **str** | Job status (pending | running | completed | failed). &#x60;completed&#x60; means the job finished; per-Rule success/failure lives in &#x60;results&#x60;. | 
**error** | **str** | Error message if the JOB itself failed (distinct from a per-Rule &#x60;error&#x60; result, which is a soft outcome inside a completed job). | [optional] 
**results** | [**List[DryRunRuleResult]**](DryRunRuleResult.md) | Per-Rule dry-run outcomes (once completed). | [optional] 
**warnings** | **List[str]** | Non-fatal advisories about the job as a whole (e.g. no PENDING_REVIEW Rules to validate). Present once completed. | [optional] 

## Example

```python
from coa_control_plane_server.models.get_dry_run_rules_job_response_content import GetDryRunRulesJobResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetDryRunRulesJobResponseContent from a JSON string
get_dry_run_rules_job_response_content_instance = GetDryRunRulesJobResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetDryRunRulesJobResponseContent.to_json())

# convert the object into a dict
get_dry_run_rules_job_response_content_dict = get_dry_run_rules_job_response_content_instance.to_dict()
# create an instance of GetDryRunRulesJobResponseContent from a dict
get_dry_run_rules_job_response_content_from_dict = GetDryRunRulesJobResponseContent.from_dict(get_dry_run_rules_job_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


