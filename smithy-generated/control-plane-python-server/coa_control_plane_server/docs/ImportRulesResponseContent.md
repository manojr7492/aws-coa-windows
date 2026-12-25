# ImportRulesResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**job_id** | **str** | Handle of the import job. | 
**status** | **str** | Job status (completed for a synchronous import | in_progress). | 
**imported_count** | **float** | Number of Rules generated as PENDING_REVIEW (synchronous case). | [optional] 
**warnings** | **List[str]** | Non-fatal warnings raised during import. | [optional] 

## Example

```python
from coa_control_plane_server.models.import_rules_response_content import ImportRulesResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ImportRulesResponseContent from a JSON string
import_rules_response_content_instance = ImportRulesResponseContent.from_json(json)
# print the JSON string representation of the object
print(ImportRulesResponseContent.to_json())

# convert the object into a dict
import_rules_response_content_dict = import_rules_response_content_instance.to_dict()
# create an instance of ImportRulesResponseContent from a dict
import_rules_response_content_from_dict = ImportRulesResponseContent.from_dict(import_rules_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


