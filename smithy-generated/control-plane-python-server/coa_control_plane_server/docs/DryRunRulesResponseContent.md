# DryRunRulesResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**job_id** | **str** | Handle of the started dry-run job. | 
**status** | **str** | Initial job status (pending). | 

## Example

```python
from coa_control_plane_server.models.dry_run_rules_response_content import DryRunRulesResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of DryRunRulesResponseContent from a JSON string
dry_run_rules_response_content_instance = DryRunRulesResponseContent.from_json(json)
# print the JSON string representation of the object
print(DryRunRulesResponseContent.to_json())

# convert the object into a dict
dry_run_rules_response_content_dict = dry_run_rules_response_content_instance.to_dict()
# create an instance of DryRunRulesResponseContent from a dict
dry_run_rules_response_content_from_dict = DryRunRulesResponseContent.from_dict(dry_run_rules_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


